import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { D as t, M as n, a as r, b as i, i as a, n as o, o as s, p as c, r as l, t as u, x as d } from "./popup-mHmygy36.js";
import { d as f, i as p, t as m, u as h } from "./modal-attribute-sNpmugpF.js";
import { C as g, d as ee, f as _, g as v, l as te, m as y, n as b, t as x } from "./use-primitive-pI7agA-m.js";
import { a as S, c as C, d as w, i as T, l as E, n as D, r as ne, s as re, t as O } from "./glass-popup-_iZbIfPc.js";
import { o as k } from "./presence-j-JhlKVp.js";
import { i as A, n as j, r as M, t as N } from "./shortcut-slot-BMnkkCbX.js";
import { n as P, t as F } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-slots.js
function I(e, t, n, r, i) {
	e.press?.keydown(t, n, r, i) || e.focus?.keydown(t) || e.popup.triggerKeydown(t);
}
function L(e, t, n) {
	i(n, t) && e.popup.keydown(t);
}
function R(e, t, n, r) {
	let { preset: i, control: a, contentProps: o, triggerElement: s, element: c, popup: l, press: u, rules: d, presentation: f } = t, { placement: p } = i;
	i.resetStyles?.bind(e);
	let m = !!o(n).inline;
	return (f ?? l).bind(e, {
		inline: m,
		anchor: () => a.anchor() ?? p?.anchor(e, o().anchor, s),
		position: p && !m ? () => p.options(o(n), {
			side: i.side,
			align: "center"
		}, c("arrow")) : void 0,
		rendered: r && ((e) => g(r, e)),
		initialFocus: u && (() => u.initialFocus(l.element(), o().initialFocus, d?.preferredFocus)),
		backdrop: () => c("backdrop"),
		...d?.bind?.()
	});
}
function z(e, t) {
	return e.get().trigger === null && e.set({ trigger: t }), () => {
		e.get().trigger === t && !e.get().open && e.set({ trigger: null });
	};
}
function B(e) {
	return e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value"
		},
		state: (e, { key: t, props: n }) => ({
			open: e.open && (e.trigger === null || e.trigger === t),
			disabled: !!n.disabled
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { press: a, focus: o, role: s } = i.internal;
			return (a ?? o)?.triggerAttrs(e, t, n, r, s) ?? {};
		},
		on: {
			pointerenter: (e, { api: t, key: n, props: r }) => !r.disabled && t.internal.hover?.enter(e, n, r.payload),
			pointerleave: (e, { api: t }) => t.internal.hover?.leave(e),
			focusin: (e, { api: t, key: n, props: r }) => !r.disabled && t.internal.focus?.enter(n, r.payload, e),
			focusout: (e, { api: t }) => t.internal.focus?.leave(e),
			keydown: (e, { api: t, el: n, key: r, props: i }) => n && I(t.internal, e, n, r, i)
		},
		press: ({ api: e, key: t, props: n }, r) => e.internal.press?.press(t, n, r),
		bind(e, { api: t, key: n, id: r, store: i }) {
			return z(i, n);
		}
	});
}
function V(e) {
	return e({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			container: "value",
			arrowPadding: "number",
			anchor: "string",
			initialFocus: "string",
			finalFocus: "string",
			keepMounted: "boolean"
		},
		connect: d,
		role: (e, { api: t }) => t.internal.role,
		roles: [
			"dialog",
			"alertdialog",
			"menu",
			"tooltip"
		],
		keys: ["Tab"],
		state: (e) => ({
			open: e.open,
			modal: e.modal,
			presentation: e.presentation,
			payload: e.payload
		}),
		present: (e, { props: t, api: n }) => e.mounted || !!t.keepMounted || n.internal.role === "tooltip",
		attrs: (e, { id: t, api: n }) => {
			let { role: r, press: i, triggerName: a } = n.internal;
			return {
				...c(e, t),
				tabindex: r === "tooltip" ? void 0 : "-1",
				...i?.contentAttrs(e, t, r),
				...a?.contentAttrs(e, t)
			};
		},
		on: {
			keydown: (e, { api: t, el: n }) => n && L(t.internal, e, n),
			pointerenter: (e, { api: t }) => t.internal.hover?.enter(e),
			pointerleave: (e, { api: t }) => t.internal.hover?.leaveContent(e)
		},
		bind(e, t) {
			return w(t.store, "titled"), R(e, t.api.internal, t.key, t);
		}
	});
}
function H(e) {
	return e({ present: (e) => e.presentation === "sheet" });
}
function U(e) {
	return e({
		attrs: (e, { id: t }) => ({ id: `${t}-title` }),
		bind: (e, { store: t }) => E(t, "titled", { now: !0 })
	});
}
function ie(e) {
	return e({
		attrs: (e, { id: t }) => ({ id: `${t}-description` }),
		bind: (e, { store: t }) => E(t, "described", { now: !0 })
	});
}
function W(e) {
	return e({
		attrs: () => ({ type: "button" }),
		press: ({ api: e }, t) => e.internal.control.hide({
			reason: "close-press",
			event: t
		})
	});
}
function G(e) {
	return e({
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...k(e.open)
		}),
		bind(e, { api: t }) {
			t.internal.popup.checkPlacement();
		}
	});
}
// node_modules/@ui-sdk/core/dist/components/popover/popover.js
function K(e) {
	let t = h(e, { preset: p });
	return {
		...t,
		internal: Object.assign(t.internal, { shortcutOf: (t) => M(e, "trigger", t, { beside: !0 }) })
	};
}
var q = /* @__PURE__ */ v({
	name: "popover",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		modal: m,
		openOnHover: "boolean",
		delay: "number",
		closeDelay: "number",
		presentation: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: (e) => ({
		...f(e),
		apple: n()
	}),
	sync: (e) => e.open === void 0 ? {} : { open: e.open },
	api: K,
	slots: (e) => {
		let n = B(e), r = V(e);
		return {
			trigger: e({
				props: {
					id: "id",
					disabled: "boolean",
					focusableWhenDisabled: "boolean",
					payload: "value",
					shortcut: "string"
				},
				state: n.state,
				attrs: (e, r) => ({
					...n.attrs(e, r),
					"aria-keyshortcuts": r.props.shortcut ? t(r.props.shortcut, e.apple) : void 0
				}),
				on: n.on,
				press: n.press,
				bind(e, t) {
					let { api: r, key: i } = t, a = n.bind(e, t);
					N(t.store);
					let o = j(() => t.props.shortcut, (e) => {
						t.props.disabled || (r.isOpen() ? r.internal.control.hide({
							reason: "shortcut",
							event: e
						}) : r.internal.control.show({
							event: e,
							by: "keyboard",
							reason: "shortcut",
							trigger: i,
							payload: t.props.payload
						}));
					}, { layer: e }, (e) => g(t, e));
					return () => {
						o(), a?.();
					};
				}
			}),
			content: e({
				...r,
				props: {
					...r.props,
					inline: "boolean"
				},
				state: (e) => ({
					open: e.open,
					modal: e.modal,
					presentation: e.presentation,
					payload: e.payload
				})
			}),
			viewport: H(e),
			title: U(e),
			description: ie(e),
			close: W(e),
			arrow: G(e),
			shortcut: A(e, (e, t, n) => n && t.internal.shortcutOf(n))
		};
	},
	agent: { actions: ["setOpen"] }
}), J = /* @__PURE__ */ e(P(), 1), Y = F(), X = b(q, {
	trigger: "button",
	title: "h2",
	description: "p",
	close: "button",
	arrow: "div"
}), Z = J.createContext(void 0), ae = J.createContext(null);
function oe({ children: e, container: t, ...n }) {
	let r = _(q, n);
	return s(n.controller, r), /* @__PURE__ */ (0, Y.jsx)(x, {
		handle: r,
		children: /* @__PURE__ */ (0, Y.jsx)(Z.Provider, {
			value: t,
			children: e
		})
	});
}
function se({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Y.jsx)(ae.Provider, {
		value: { shortcut: a },
		children: /* @__PURE__ */ (0, Y.jsx)(u, {
			primitive: q,
			controller: e,
			fallback: () => y("button", {
				type: "button",
				disabled: n && !r,
				"aria-disabled": n && r || void 0,
				...s
			}, o, {
				open: !1,
				disabled: !!n
			}),
			children: /* @__PURE__ */ (0, Y.jsx)(X.Trigger, { ...t })
		})
	});
}
function ce({ side: e, align: t, sideOffset: n, alignOffset: i, collisionPadding: s, arrowPadding: c, anchor: u, initialFocus: d, finalFocus: f, keepMounted: p, inline: m, container: h, render: g, ..._ }) {
	let v = r(a(h, Z)), y = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: i,
		collisionPadding: s,
		arrowPadding: c,
		anchor: u,
		initialFocus: d,
		finalFocus: f,
		keepMounted: p,
		inline: m
	}, b = te(q), x = {
		..._,
		render: l(b, g)
	}, S = ee(b, "content", y, x);
	return S && (m ? S : o(S, v));
}
X.Title, X.Description, X.Close, X.Arrow;
// src/components/liquid-glass/glass-popover.tsx
var le = {
	center: T,
	edge: S
};
function Q({ children: e, from: t = "bottom", tempo: n, ...r }) {
	let i = C({
		opening: "morph",
		from: t,
		tempo: n
	});
	return /* @__PURE__ */ (0, Y.jsx)(oe, {
		...r,
		children: /* @__PURE__ */ (0, Y.jsx)(D.Provider, {
			value: i,
			children: e
		})
	});
}
function $({ children: e, className: t = "", ...n }) {
	let r = (0, J.useContext)(D);
	return /* @__PURE__ */ (0, Y.jsxs)(se, {
		"data-glass-host": "",
		className: `inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${t}`,
		...n,
		children: [r && /* @__PURE__ */ (0, Y.jsx)(O, { popup: r }), /* @__PURE__ */ (0, Y.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: re(e)
		})]
	});
}
function ue({ children: e, className: t = "", over: n = "center", side: r = "bottom", align: i = "center", sideOffset: a, ...o }) {
	let s = (0, J.useContext)(D);
	return /* @__PURE__ */ (0, Y.jsxs)(ce, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side: n === "center" ? "bottom" : r,
		align: i,
		sideOffset: a ?? 0,
		className: `group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${a === void 0 ? le[n] : ""} ${t}`,
		...o,
		children: [s && /* @__PURE__ */ (0, Y.jsx)(ne, { popup: s }), /* @__PURE__ */ (0, Y.jsx)(D.Provider, {
			value: null,
			children: /* @__PURE__ */ (0, Y.jsx)("div", {
				"data-glass-list": "",
				className: "flex flex-col gap-3",
				children: e
			})
		})]
	});
}
export { Q as GlassPopover, Q as default, ue as GlassPopoverContent, $ as GlassPopoverTrigger };
